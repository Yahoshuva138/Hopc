import { CHURCH_INFO, type Language } from '../data/churchData';
import { SafeImage } from './SafeImage';

interface CovenantAboutSectionProps {
  language: Language;
}

export function CovenantAboutSection({ language }: CovenantAboutSectionProps) {
  const isEn = language === 'en';

  return (
    <section id="about" className="w-full scroll-mt-16">
      {/* Sanctuary Navy Covenant Scripture Band */}
      <div className="bg-[#141E2B] text-[#F4F2ED]">
        <div className="mx-auto max-w-[1000px] px-5 py-20 md:px-8 md:py-24 text-center">
          <p className="text-xs font-medium tracking-widest uppercase text-[#D8BE86]">
            {isEn ? 'Our Covenant Scripture' : 'మా నిబంధన వాక్యము'}
          </p>

          <div className="mx-auto mt-8 border-y border-[#C6A969]/35 py-10 md:py-12">
            <blockquote className="font-serif text-2xl sm:text-3xl lg:text-[2.15rem] italic leading-[1.48] text-[#F9F7F3] text-balance">
              {isEn ? CHURCH_INFO.covenantVerse.textEn : CHURCH_INFO.covenantVerse.textTe}
            </blockquote>
            <cite className="mt-6 block not-italic text-sm font-medium tracking-wide text-[#D8BE86]">
              — {isEn ? CHURCH_INFO.covenantVerse.refEn : CHURCH_INFO.covenantVerse.refTe}
            </cite>
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-[0.95rem] leading-[1.85] text-[#D2D8E0]">
            {isEn
              ? CHURCH_INFO.covenantVerse.textTe
              : CHURCH_INFO.covenantVerse.textEn}
          </p>
        </div>
      </div>

      {/* Asymmetric Story & Proof Band */}
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B3E]">
                {isEn ? 'About Our Fellowship' : 'మా సంఘం గురించి'}
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] text-[#141E2B] text-balance">
                {isEn
                  ? 'Rooted in Prayer, Welcoming Every Generation'
                  : 'ప్రార్థనలో వేరూని, ప్రతి తరాన్ని ఆహ్వానిస్తున్న సంఘం'}
              </h2>
              <p className="mt-6 max-w-prose text-base leading-[1.75] text-[#3B424C]">
                {isEn
                  ? 'House of Prayer Church stands across from the Fruit Market on Singena Agrahara Road in Huskur, Bengaluru. We are a local Telugu and English Christian congregation committed to teaching God’s Word faithfully, praying earnestly for families, and walking together through every season of life.'
                  : 'బెంగళూరులోని హుస్కూరు, సింగెన అగ్రహారం రోడ్‌లో ఫ్రూట్ మార్కెట్ ఎదురుగా హౌస్ ఆఫ్ ప్రేయర్ చర్చ్ ఉంది. దేవుని వాక్యాన్ని నమ్మకంగా బోధించడం, కుటుంబాల కోసం ఆసక్తితో ప్రార్థించడం మరియు జీవితంలోని ప్రతి దశలో పరస్పరం సహవాసంతో నడవడం మా సంఘం యొక్క ధ్యేయం.'}
              </p>
              <p className="mt-4 max-w-prose text-base leading-[1.75] text-[#3B424C]">
                {isEn
                  ? 'Whether you are new to Bengaluru, seeking a quiet place to pray during the week, or looking for a church family for your children, our doors are open to you.'
                  : 'మీరు బెంగళూరుకు కొత్తవారైనా, వారంలో ప్రశాంతంగా ప్రార్థించాలనుకున్నా, లేదా మీ కుటుంబం కోసం ఆత్మీయ సహవాసాన్ని వెతుకుతున్నా మా ద్వారాలు ఎల్లప్పుడూ తెరిచి ఉంటాయి.'}
              </p>
            </div>

            {/* Adjacent Claim-to-Proof Metrics */}
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-[#E3DFD7] pt-8">
              <div>
                <dt className="text-xs text-[#58606B]">
                  {isEn ? 'Google Maps' : 'గూగుల్ మ్యాప్స్'}
                </dt>
                <dd className="mt-1 font-serif text-3xl font-semibold text-[#141E2B] tabular-nums">
                  {CHURCH_INFO.googleRating} / 5
                </dd>
                <dd className="mt-0.5 text-xs text-[#58606B]">
                  {isEn ? `${CHURCH_INFO.googleReviewCount} ratings` : `${CHURCH_INFO.googleReviewCount} రేటింగ్‌లు`}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#58606B]">
                  {isEn ? 'YouTube Church' : 'యూట్యూబ్ ఛానెల్'}
                </dt>
                <dd className="mt-1 font-serif text-3xl font-semibold text-[#141E2B] tabular-nums">
                  {CHURCH_INFO.youtubeFollowersLabel}
                </dd>
                <dd className="mt-0.5 text-xs text-[#58606B]">
                  {isEn ? 'Subscribers' : 'చందాదారులు'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#58606B]">
                  {isEn ? 'Fellowship' : 'సహవాస భాషలు'}
                </dt>
                <dd className="mt-1 font-serif text-3xl font-semibold text-[#141E2B]">
                  {isEn ? '2' : '2'}
                </dd>
                <dd className="mt-0.5 text-xs text-[#58606B]">
                  {isEn ? 'Telugu & English' : 'తెలుగు & ఇంగ్లీష్'}
                </dd>
              </div>
            </dl>
          </div>

          <figure className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-0 overflow-hidden rounded-lg bg-[#EAE6DE]">
              <SafeImage
                src={CHURCH_INFO.images.fellowshipPrayer}
                alt="South Indian congregation families praying together inside a sunlit sanctuary"
                className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                fallbackLabel="House of Prayer Fellowship"
              />
            </div>
            <figcaption className="mt-3 text-xs italic text-[#58606B]">
              {isEn
                ? 'Fig. 1 — Intergenerational prayer and Sunday fellowship in the spirit of Isaiah 59:21.'
                : 'యెషయా 59:21 ప్రకారం తరాలుగా సాగే ప్రార్థన మరియు ఆదివారం సహవాసం.'}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
