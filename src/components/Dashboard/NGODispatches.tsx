import { EnvelopeSimple, CheckCircle } from "@phosphor-icons/react";

const RECENT_MAILS = [
  {
    id: "m1",
    org: "Red Cross International",
    subject: "Urgent: Medical supplies required",
    time: "10 mins ago",
    status: "Sent",
  },
  {
    id: "m2",
    org: "Doctors Without Borders",
    subject: "Alert coordinates confirmed",
    time: "1 hr ago",
    status: "Replied",
  },
  {
    id: "m3",
    org: "UNICEF",
    subject: "Food supply route disruption",
    time: "2 hrs ago",
    status: "Sent",
  },
  {
    id: "m4",
    org: "Amnesty International",
    subject: "Human rights distress signals",
    time: "5 hrs ago",
    status: "Read",
  },
  {
    id: "m5",
    org: "World Food Programme",
    subject: "Logistics update",
    time: "1 day ago",
    status: "Replied",
  },
];

export function NGODispatches() {
  return (
    <div className="flex flex-col gap-3">
      {RECENT_MAILS.map((mail) => (
        <div
          key={mail.id}
          className="p-3.5 rounded-2xl border border-gray-100 hover:border-purple-200 hover:shadow-sm transition-all bg-gray-50/30 group cursor-pointer flex flex-col gap-2"
        >
          <div className="flex justify-between items-start">
             <div className="flex items-center gap-2">
                 <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0">
                     <EnvelopeSimple size={12} weight="bold" />
                 </div>
                 <span className="text-sm font-bold text-gray-900 truncate max-w-[200px]">{mail.org}</span>
             </div>
             <span className="text-xs text-gray-400 font-medium shrink-0">{mail.time}</span>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-700 truncate">{mail.subject}</p>
            <div className="flex items-center gap-1 mt-1 text-[10px] uppercase font-bold text-gray-500">
               {mail.status === "Replied" && <CheckCircle className="text-green-500" weight="fill" />}
               {mail.status === "Sent" && <CheckCircle className="text-gray-400" />}
               {mail.status === "Read" && <CheckCircle className="text-blue-500" weight="fill" />}
               <span className={mail.status === "Replied" ? "text-green-600" : mail.status === "Read" ? "text-blue-600" : ""}>{mail.status}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
