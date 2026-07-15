/**
 * useAtlasSprite - 从 atlas 裁出单个资产，再生成组件渲染样式。
 */

import { computed, ref, watch, type CSSProperties, type Ref } from 'vue'
import type { AssetMetadata, AssetFit } from '../types'

const KEY_COLOR = [255, 0, 255] as const
const KEY_TOLERANCE = 90
const EDGE_ERODE_PX = 1
const spriteCache = new Map<string, Promise<string>>()

function isRefLike<T>(value: Ref<T> | T): value is Ref<T> {
  return !!value && typeof value === 'object' && 'value' in value
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

function keyOutMagenta(ctx: CanvasRenderingContext2D, width: number, height: number) {
  const imageData = ctx.getImageData(0, 0, width, height)
  const data = imageData.data

  for (let i = 0; i < data.length; i += 4) {
    const dr = data[i] - KEY_COLOR[0]
    const dg = data[i + 1] - KEY_COLOR[1]
    const db = data[i + 2] - KEY_COLOR[2]
    const distance = Math.sqrt(dr * dr + dg * dg + db * db)

    if (distance < KEY_TOLERANCE) {
      data[i + 3] = 0
      continue
    }

    const isMagentaSpill =
      data[i] > 120 &&
      data[i + 2] > 120 &&
      data[i + 1] < Math.min(data[i], data[i + 2]) - 40

    if (isMagentaSpill) {
      data[i] = Math.min(data[i], data[i + 1] + 60)
      data[i + 2] = Math.min(data[i + 2], data[i + 1] + 60)
    }
  }

  if (EDGE_ERODE_PX > 0) {
    const alpha = new Uint8ClampedArray(data.length / 4)
    for (let i = 0; i < alpha.length; i += 1) {
      alpha[i] = data[i * 4 + 3]
    }

    for (let pass = 0; pass < EDGE_ERODE_PX; pass += 1) {
      const source = alpha.slice()
      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          const idx = y * width + x
          if (source[idx] === 0) continue

          let min = 255
          for (let dy = -1; dy <= 1; dy += 1) {
            for (let dx = -1; dx <= 1; dx += 1) {
              const ny = y + dy
              const nx = x + dx
              if (ny < 0 || nx < 0 || ny >= height || nx >= width) {
                min = 0
                continue
              }
              min = Math.min(min, source[ny * width + nx])
            }
          }
          alpha[idx] = min
        }
      }
    }

    for (let i = 0; i < alpha.length; i += 1) {
      data[i * 4 + 3] = alpha[i]
    }
  }

  ctx.putImageData(imageData, 0, 0)
}

function cropSpriteToDataUrl(asset: AssetMetadata, atlasUrl: string) {
  const { sprite } = asset
  const cacheKey = [
    atlasUrl,
    sprite.x,
    sprite.y,
    sprite.width,
    sprite.height,
    KEY_TOLERANCE,
    EDGE_ERODE_PX
  ].join(':')

  const cached = spriteCache.get(cacheKey)
  if (cached) return cached

  const promise = loadImage(atlasUrl).then((img) => {
    const canvas = document.createElement('canvas')
    canvas.width = sprite.width
    canvas.height = sprite.height

    const ctx = canvas.getContext('2d')
    if (!ctx) {
      throw new Error('Canvas 2D context is not available')
    }

    ctx.drawImage(
      img,
      sprite.x,
      sprite.y,
      sprite.width,
      sprite.height,
      0,
      0,
      sprite.width,
      sprite.height
    )

    keyOutMagenta(ctx, sprite.width, sprite.height)

    return canvas.toDataURL('image/png')
  })

  spriteCache.set(cacheKey, promise)
  return promise
}

function scaledLength(baseSize: string, value: number, spriteWidth: number) {
  return `calc(${baseSize} * ${value / spriteWidth})`
}

function resolveFit(asset: AssetMetadata): AssetFit {
  return asset.fit ?? (asset.type === '9slice' ? 'stretch-both' : 'fixed-aspect')
}

export function useAtlasSprite(
  asset: Ref<AssetMetadata | null> | AssetMetadata | null,
  atlasUrl: Ref<string> | string,
  size?: string
) {
  const assetValue = computed(() => {
    return isRefLike(asset) ? asset.value : asset
  })

  const urlValue = computed(() => {
    return isRefLike(atlasUrl) ? atlasUrl.value : atlasUrl
  })

  const croppedDataUrl = ref<string>('')
  const is9Slice = computed(() => assetValue.value?.type === '9slice')

  let requestId = 0

  watch([assetValue, urlValue], async ([asset, url]) => {
    const currentRequest = requestId + 1
    requestId = currentRequest

    if (!asset || !url) {
      croppedDataUrl.value = ''
      return
    }

    if (typeof document === 'undefined') {
      return
    }

    try {
      const dataUrl = await cropSpriteToDataUrl(asset, url)
      if (requestId === currentRequest) {
        croppedDataUrl.value = dataUrl
      }
    } catch (error) {
      console.error('[useAtlasSprite] Failed to crop sprite:', error)
      if (requestId === currentRequest) {
        croppedDataUrl.value = ''
      }
    }
  }, { immediate: true })

  const sliceStyle = computed<CSSProperties>(() => {
    const asset = assetValue.value
    if (!asset || !is9Slice.value || !asset.slice || !croppedDataUrl.value) {
      return {}
    }

    const { top, right, bottom, left } = asset.slice
    const baseSize = size || asset.defaultSize
    const borderTop = scaledLength(baseSize, top, asset.sprite.width)
    const borderRight = scaledLength(baseSize, right, asset.sprite.width)
    const borderBottom = scaledLength(baseSize, bottom, asset.sprite.width)
    const borderLeft = scaledLength(baseSize, left, asset.sprite.width)

    return {
      borderStyle: 'solid',
      borderColor: 'transparent',
      borderImageSource: `url(${croppedDataUrl.value})`,
      borderImageSlice: `${top} ${right} ${bottom} ${left} fill`,
      borderImageWidth: `${borderTop} ${borderRight} ${borderBottom} ${borderLeft}`,
      borderImageRepeat: 'stretch',
      borderWidth: `${borderTop} ${borderRight} ${borderBottom} ${borderLeft}`,
      boxSizing: 'border-box',
      background: 'transparent'
    }
  })

  const fixedStyle = computed<CSSProperties>(() => {
    const asset = assetValue.value
    if (!asset || !croppedDataUrl.value) return {}

    return {
      backgroundImage: `url(${croppedDataUrl.value})`,
      backgroundSize: 'contain',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
      aspectRatio: `${asset.sprite.width} / ${asset.sprite.height}`
    }
  })

  const componentStyle = computed<CSSProperties>(() => {
    const asset = assetValue.value
    if (!asset || !croppedDataUrl.value) return {}

    const finalSize = size || asset.defaultSize

    if (is9Slice.value) {
      const fit = resolveFit(asset)
      const minimumSize = asset.minSize

      if (fit === 'stretch-y') {
        return {
          ...sliceStyle.value,
          height: finalSize,
          minWidth: minimumSize ?? `calc(${finalSize} * ${asset.sprite.width / asset.sprite.height})`
        }
      }

      return {
        ...sliceStyle.value,
        width: finalSize,
        minWidth: minimumSize,
        minHeight: `calc(${finalSize} * ${asset.sprite.height / asset.sprite.width})`
      }
    }

    return {
      ...fixedStyle.value,
      width: finalSize,
      height: `calc(${finalSize} * ${asset.sprite.height / asset.sprite.width})`
    }
  })

  const contentStyle = computed<CSSProperties>(() => {
    const asset = assetValue.value
    if (!asset) return {}

    const baseSize = size || asset.defaultSize
    const inset = asset.contentInset
    const slice = asset.slice
    const spriteWidth = asset.sprite.width

    const innerInset = {
      top: Math.max((inset?.top ?? 0) - (slice?.top ?? 0), 0),
      right: Math.max((inset?.right ?? 0) - (slice?.right ?? 0), 0),
      bottom: Math.max((inset?.bottom ?? 0) - (slice?.bottom ?? 0), 0),
      left: Math.max((inset?.left ?? 0) - (slice?.left ?? 0), 0)
    }

    const offsetX = asset.textOffset?.x ?? 0
    const offsetY = asset.textOffset?.y ?? 0
    const hasOffset = offsetX !== 0 || offsetY !== 0

    if (!inset && !hasOffset) {
      return {}
    }

    return {
      paddingTop: scaledLength(baseSize, innerInset.top, spriteWidth),
      paddingRight: scaledLength(baseSize, innerInset.right, spriteWidth),
      paddingBottom: scaledLength(baseSize, innerInset.bottom, spriteWidth),
      paddingLeft: scaledLength(baseSize, innerInset.left, spriteWidth),
      transform: hasOffset
        ? `translate(${scaledLength(baseSize, offsetX, spriteWidth)}, ${scaledLength(baseSize, offsetY, spriteWidth)})`
        : undefined
    }
  })

  return {
    componentStyle,
    contentStyle
  }
}


