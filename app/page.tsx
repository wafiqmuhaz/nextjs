export default function Home() {
  return (
    <div className="container">
      <div className="logo">▲</div>
      <h1>Next.js on AfiaCloud</h1>
      <p className="subtitle">
        This Next.js 14 application has been statically exported and deployed
        to AfiaCloud Hosting. Edit <code>app/page.tsx</code> to get started.
      </p>
      <div className="badge">
        <span className="dot" />
        Live on AfiaCloud
      </div>
      <div className="tech">
        <span>Next.js 14</span>
        <span>React 18</span>
        <span>TypeScript</span>
        <span>Static Export</span>
      </div>
    </div>
  );
}
