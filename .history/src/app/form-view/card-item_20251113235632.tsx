"use-client"
type jobCardProps   = {
  title: string;
  company: string;
  description: string;
  status: string;
};

export const JobCard = ({ title, company, description, status }: jobCardProps) => {
  return (

    <div className="flex flex-col justify-between bg-white shadow-sm rounded-xl p-4 w-[300px] h-[220px] "> 
        <div>
            <div className="flex justify-between items-start">
                <h3 className="font-semibold text-gray-900">{title}</h3>
            </div>

        <p className="text-sm text-gray-500">{company}</p>
        <p className="text-sm text-gray-600 mt-2">{description}</p>
        </div>

        <div className="self-start px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">{status} </div>
    </div>
  );
};