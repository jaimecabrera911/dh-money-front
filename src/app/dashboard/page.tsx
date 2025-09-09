import ResumeCard from "@/components/ResumeCard";
import CustomButton from "@/components/ButtonDashboard";
import ActivityCard from "@/components/ActivityCard";

export default function Dashboard() {
    return (
        <div>
            <div className="mb-6">
                <ResumeCard/>
            </div>
            <div className="flex justify-center gap-4 mb-6">
                <CustomButton href="/dashboard/load-money" text="Cargar Dinero"/>
                <CustomButton href="/dashboard/services" text="Pago de servicios"/>
            </div>
            <div>
                <ActivityCard/>
            </div>
        </div>
    );
}