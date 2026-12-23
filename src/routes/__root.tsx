import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { Footer } from "#/components/shared/layout/footer.tsx";
import { Nav } from "#/components/shared/layout/nav/nav.tsx";
import { socialShare } from "#/content/seo.ts";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "Chingu",
			},
			{ name: "description", content: socialShare.description },
			{ property: "og:type", content: "website" },
			{ property: "og:site_name", content: "Chingu" },
			{ property: "og:title", content: socialShare.title },
			{ property: "og:description", content: socialShare.description },
			{ property: "og:image", content: socialShare.image.url },
			{ property: "og:image:width", content: socialShare.image.width },
			{ property: "og:image:height", content: socialShare.image.height },
			{ property: "og:image:alt", content: socialShare.image.alt },
			{ name: "twitter:card", content: "summary_large_image" },
		],
		links: [
			{
				rel: "stylesheet",
				href: appCss,
			},
		],
		scripts: [
			{
				src: "https://www.googletagmanager.com/gtag/js?id=G-ZN61QRGD5Z",
				async: true,
			},
			{
				children: `
				  window.dataLayer = window.dataLayer || [];
				  function gtag(){dataLayer.push(arguments);}
				  gtag('js', new Date());
				  gtag('config', 'G-ZN61QRGD5Z');
				`,
			},
		],
	}),
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body>
				<div className="flex flex-col min-h-screen">
					<Nav />
					<main className="flex-1">{children}</main>
					<TanStackDevtools
						config={{
							position: "bottom-right",
						}}
						plugins={[
							{
								name: "Tanstack Router",
								render: <TanStackRouterDevtoolsPanel />,
							},
						]}
					/>
					<Footer />
				</div>
				<Scripts />
			</body>
		</html>
	);
}
