import React from "react";
import "./about.css";

export default function About(){
    return (
        <main className="about-container">
            <section className="about-hero">
                <h1>About Clicks</h1>
                <p className="lead">We capture stories with precision, passion and the latest photography technology — delivering stunning photos and videos for every occasion.</p>
            </section>

            <section className="about-content">
                <h2>State‑of‑the‑Art Equipment</h2>
                <p>Our team shoots with modern, professional gear to ensure exceptional image quality in any condition. We use mirrorless full‑frame cameras, cinema lenses, pro lighting kits, stabilized gimbals, and aerial drones — all configured to capture sharp, richly detailed RAW files that retain maximum dynamic range for postproduction.</p>

                <h2>Services We Offer</h2>
                <ul>
                    <li><strong>Event &amp; Wedding Photography:</strong> Candid storytelling and cinematic coverage with multiple shooters available.</li>
                    <li><strong>Commercial &amp; Product Shoots:</strong> Studio and on-location product photography with pro lighting and retouching.</li>
                    <li><strong>Videography &amp; Drone Services:</strong> Smooth cinematic video, aerial coverage and full editing suites.</li>
                    <li><strong>Albums, Prints &amp; Digital Delivery:</strong> High-quality prints, custom albums and fast secure digital galleries.</li>
                </ul>

                <h2>Why Clients Choose Us</h2>
                <p>We combine technical excellence with friendly service. From a complimentary consultation to same‑day sneak peeks and reliable delivery schedules, our process is built around clear communication and creative collaboration. Every shoot follows strict backup and archiving procedures to guarantee your memories are safe.</p>

                <h2>Commitment to Quality</h2>
                <p>All final images receive professional color grading and selective retouching. We maintain strict hygiene and equipment maintenance standards, and carry full liability insurance for peace of mind on every job.</p>

                <h2>Get in Touch</h2>
                <p>Whether you’re planning an intimate portrait session or a large commercial production, we tailor each package to fit your goals and budget. Book a consultation today and let’s make something beautiful.</p>
            </section>
        </main>
    );
}