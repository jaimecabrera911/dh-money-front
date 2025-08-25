interface FeatureCardMobileProps {
  title: string;
  description: string;
  className?: string;
}

export default function FeatureCardMobile({ title, description, className = "" }: FeatureCardMobileProps) {
  return (
    <div className={`bg-white rounded-[30px] p-6 sm:p-8 mx-auto max-w-md sm:max-w-lg ${className}`}>
      <h3 className="text-black text-2xl sm:text-3xl font-bold mb-3">
        {title}
      </h3>
      <div className="w-full h-0.5 bg-[#c1fd35] mb-3" style={{backgroundColor: '#c1fd35', height: '2px'}}></div>
      <p className="text-black text-lg sm:text-xl leading-relaxed">
        {description}
      </p>
    </div>
  );
}