interface FeatureCardProps {
  title: string;
  description: string;
  className?: string;
}

export default function FeatureCard({ title, description, className = "" }: FeatureCardProps) {
  return (
    <div className={`bg-white rounded-[30px] p-8 flex flex-col gap-3 ${className}`}>
      <h3 className="text-black text-4xl font-bold leading-[54px] whitespace-nowrap">
        {title}
      </h3>
      <div className="w-full bg-[#c1fd35]" style={{height: '2px'}}></div>
      <p className="text-black text-xl leading-relaxed">
        {description}
      </p>
    </div>
  );
}