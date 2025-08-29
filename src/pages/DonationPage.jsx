import DonationProgress from "../components/DonationProgress";
import DonationDetails from "../components/DonationDetails";
import DonationAmountSelector from "../components/DonationAmountSelector";
import DonorList from "../components/DonorList";
import InfoBox from "../components/InfoBox";
import DonationTitle from "../components/DonationTitle";

export default function DonationPage() {
  return (
    <div className="py-20 min-h-screen bg-indigo-50 flex flex-col items-center px-6 md:px-40">
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-6 ">

        {/* Left Side - Scrollable */}
        <div className="h-[calc(100vh-5rem)] overflow-y-scroll no-scrollbar pr-2">
          <DonationTitle />
          <DonationProgress raised={2171} goal={1000} />
          <DonationDetails />
          <DonorList />
        </div>

        {/* Right Side - Fixed + Centered */}
        <div className="flex items-center justify-center">
          <div className="w-full sticky top-24">
            <DonationAmountSelector />
            <InfoBox text="📄 You'll receive a tax receipt for making a donation." />
            <InfoBox text="💡 Did you know? We fundraise with Zeffy to ensure 100% of your donation goes to our mission!" />
          </div>
        </div>
      </div>
    </div>
  );
}
