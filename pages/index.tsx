import Head from "next/head";
import Card from "../components/common/Card";
import Button from "../components/common/Button";

export default function Home() {
  return (
    <div>
      <Head>
        <title>ALX Listing App</title>
        <meta name="description" content="Airbnb clone listing page" />
      </Head>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Welcome to ALX Listing App</h1>
        <p className="text-gray-600 mb-8">
          Explore beautiful properties, apartments, and vacation rentals.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <Card
            title="Modern Apartment"
            description="2 bed · 2 bath · City Center"
            image="/assets/house.jpg"
          />
          <Card
            title="Beach House"
            description="3 bed · 2 bath · Ocean View"
            image="/assets/beach.jpg"
          />
          <Card
            title="Luxury Villa"
            description="5 bed · 4 bath · Private Pool"
            image="/assets/villa.jpg"
          />
        </div>

        <div className="mt-10">
          <Button
            label="Book Now"
            onClick={() => alert("Booking process started!")}
          />
        </div>
      </main>
    </div>
  );
}
