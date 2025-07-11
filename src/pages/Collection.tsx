import Header from "@/components/Header";
import Collection from "@/components/Collection";
import Footer from "@/components/Footer";

const CollectionPage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-20">
        <Collection />
      </div>
      <Footer />
    </div>
  );
};

export default CollectionPage;