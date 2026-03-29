import type { Metadata } from "next";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import BusinessCard from "@/components/sections/BusinessCard";
import { BUSINESSES, SITE } from "@/data/site";

export const metadata: Metadata = {
    title: SITE.name,
    description: SITE.description,
};

export default function HomePage() {
    return (
        <div className="home-page">
            <SiteHeader />

            <main className="home-main">
                <div className="cards-grid">
                    {BUSINESSES.map((biz, i) => (
                        <BusinessCard
                            key={biz.id}
                            business={biz}
                            delay={`${i * 130 + 150}ms`}
                        />
                    ))}
                </div>
            </main>

            <SiteFooter />
        </div>
    );
}