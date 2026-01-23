import { HeroSection } from "@/components/posts/HeroSection";
import { CategoriesSection } from "@/components/posts/CategoriesSection";
import { RecentPostsSection } from "@/components/posts/RecentPostsSection";
import { CTABanner } from "@/components/posts/CTABanner";
import { getAllPosts } from "@/lib/data";

export default function Home() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen">
      <HeroSection />
      <CategoriesSection />
      <RecentPostsSection posts={posts} />
      <CTABanner />
    </div>
  );
}
