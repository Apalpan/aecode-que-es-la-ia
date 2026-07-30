export function AecodeBrand({
  theme,
  className,
}: {
  theme: 'light' | 'dark'
  className?: string
}) {
  const logo = theme === 'dark' ? 'logo-white.png' : 'logo-light.png'

  return (
    <img
      className={className}
      src={`${import.meta.env.BASE_URL}aecode/${logo}`}
      width={3416}
      height={796}
      alt="AECODE"
      decoding="async"
      fetchPriority="high"
    />
  )
}
