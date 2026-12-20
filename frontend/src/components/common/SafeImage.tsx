import { useState, type ImgHTMLAttributes } from 'react'

type Props = ImgHTMLAttributes<HTMLImageElement>
export default function SafeImage({ src, alt, className, ...props }: Props) {
  const [failed, setFailed] = useState<string | undefined>()
  const fallback = '/images/image-unavailable.svg'
  return <img {...props} src={!src || failed === src ? fallback : src}
    alt={alt} className={className} onError={() => setFailed(src)} />
}
