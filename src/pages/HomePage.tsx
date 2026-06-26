import Layout from '../components/Layout';
import SectionCard from '../components/SectionCard';
import {
  HeadphonesIcon,
  BookIcon,
  PenIcon,
  MicIcon,
} from '../components/icons';

export default function HomePage() {
  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          OET on the Go
        </h1>
        <p className="mt-2 text-base text-slate-500">
          Quick exam-style practice for busy OET candidates.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SectionCard
          title="Listening"
          description="Train your ear and practise spelling common OET words."
          icon={<HeadphonesIcon className="h-6 w-6" />}
          to="/listening"
        />
        <SectionCard
          title="Reading"
          description="Skim, scan and answer exam-style reading tasks."
          icon={<BookIcon className="h-6 w-6" />}
          locked
        />
        <SectionCard
          title="Writing"
          description="Practise referral letters and case notes."
          icon={<PenIcon className="h-6 w-6" />}
          locked
        />
        <SectionCard
          title="Speaking"
          description="Rehearse role-plays with patient scenarios."
          icon={<MicIcon className="h-6 w-6" />}
          locked
        />
      </div>
    </Layout>
  );
}
