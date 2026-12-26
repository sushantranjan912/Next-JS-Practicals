export default function AboutPage(){
    return(
        <section className="page">
      <p className="eyebrow">ABOUT US</p>

      <h1>About CampusConnect</h1>

      <p>
        CampusConnect is a university student portal built
        using Next.js App Router.
      </p>

      <h2>What you can do</h2>

      <ul className="detail-list">
        <li>Browse student profiles.</li>
        <li>Explore available courses.</li>
        <li>Check academic records.</li>
        <li>Manage dashboard settings.</li>
      </ul>
    </section>


    );
}