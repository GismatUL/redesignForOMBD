import Link from "next/link";

// Internal routes go through next/link (adds the GitHub Pages base path); external ones stay plain <a>.
export default function SmartLink({ href, children, ...props }) {
  if (href && href.startsWith("/")) return <Link href={href} {...props}>{children}</Link>;
  return <a href={href} {...props}>{children}</a>;
}
