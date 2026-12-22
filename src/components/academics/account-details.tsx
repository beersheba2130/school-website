import React from "react";
import { Building2, Phone, ShieldCheck } from "lucide-react";

const BANK_DETAILS = [
  { label: "Bank Account Number", value: "50100078054420" },
  { label: "Bank Name", value: "HDFC BANK" },
  { label: "Bank Account Type", value: "CURRENT" },
  { label: "Beneficiary Name", value: "BEERSHEBA SENIOR SEC SCHOOL" },
  { label: "IFSC Code", value: "HDFC0000458" },
];

const AccountDetails = () => {
  return (
    <section className="max-w-6xl mx-auto mt-12">
      <div className="bg-white rounded-3xl border border-[#3B2565]/15 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#3B2565] to-[#5A3B8F] px-6 py-5 sm:px-8 flex items-center gap-3 text-white">
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold leading-tight">
              Official Bank Account Details
            </h2>
            <p className="text-white/75 text-xs sm:text-sm mt-0.5">
              For school fee payments via NEFT / RTGS / IMPS
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Verification Warning Box */}
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5 text-amber-900">
            <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-sm leading-relaxed space-y-1.5">
              <p className="font-bold">
                Please Verify Before Making Any Payment
              </p>
              <p>
                Always confirm the beneficiary name, account number, and IFSC
                code directly with the school accounts office before initiating
                a transfer. Do not rely solely on forwarded messages or
                third-party links. After payment, please keep your transaction
                reference/UTR number and verify receipt with the school office.
              </p>
              <p className="inline-flex flex-wrap items-center gap-1.5 font-semibold pt-1">
                <Phone className="w-4 h-4 text-amber-700" />
                Verify with Office: 05946-223030, 05946-222256, +91-8679774511
                (Civil Lines, Nainital Road, Haldwani)
              </p>
            </div>
          </div>

          {/* Bank Details Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-sm sm:text-base text-[#3B2565] border-collapse">
              <tbody>
                {BANK_DETAILS.map((row, idx) => (
                  <tr
                    key={row.label}
                    className={idx % 2 === 0 ? "bg-slate-50/70" : "bg-white"}
                  >
                    <td className="px-5 py-3.5 font-semibold border-b border-slate-200 last:border-b-0 w-1/2 sm:w-2/5">
                      {row.label}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-slate-800 border-b border-slate-200 last:border-b-0 select-all">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccountDetails;
