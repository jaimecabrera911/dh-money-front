interface FeatureCardProps {
  title: string;
  description: string;
  className?: string;
}

export default function FeatureCard({ title, description, className = "" }: FeatureCardProps) {
  return (
    <div className={`bg-white rounded-[30px] p-8 flex flex-col gap-3 ${className}`}>
      <h3 className="text-black text-4xl font-bold leading-[54px]">
        {title}
      </h3>
      <div className="w-full h-0.5 bg-[#c1fd35]" style={{backgroundColor: '#c1fd35', height: '2px'}}></div>
      <p className="text-black text-xl leading-relaxed">
        {description}
      </p>
    </div>
  );
}