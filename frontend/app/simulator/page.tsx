import PoolSimulator from "@/app/components/PoolSimulator";
import Header from "@/app/components/header";
import Footer from "@/app/components/footer";

export default function SimulatorPage() {
    return (
        <div className="flex flex-col items-center justify-start h-auto">
            <Header />
            <main className="flex flex-col items-center w-full">
                <PoolSimulator />
            </main>
            <Footer />
        </div>
    );
}
