
import { useMemo, useState } from "react";
import {
  Search,
  IndianRupee,
  CheckCircle2,
  Clock,
  XCircle,
  Eye,
  X,
  Receipt,
  CreditCard,
  Download,
  Filter,
  ShieldCheck,
} from "lucide-react";

const initialPayments = [
  {
    id: 1,
    transactionId: "TXN202612001",
    applicationId: "APP2026001",
    studentName: "Aarav Sharma",
    email: "aarav@gmail.com",
    program: "B.Tech Computer Science",
    feeType: "Admission Fee",
    amount: 50000,
    paymentMode: "UPI",
    referenceNumber: "UPI987654321001",
    paymentDate: "2026-12-10",
    status: "Pending",
  },
  {
    id: 2,
    transactionId: "TXN202612002",
    applicationId: "APP2026002",
    studentName: "Priya Verma",
    email: "priya@gmail.com",
    program: "BBA",
    feeType: "Admission Fee",
    amount: 35000,
    paymentMode: "Net Banking",
    referenceNumber: "NB123456789001",
    paymentDate: "2026-12-12",
    status: "Verified",
  },
  {
    id: 3,
    transactionId: "TXN202612003",
    applicationId: "APP2026003",
    studentName: "Rahul Das",
    email: "rahul@gmail.com",
    program: "B.Tech Computer Science",
    feeType: "Semester Fee",
    amount: 45000,
    paymentMode: "Bank Transfer",
    referenceNumber: "NEFT456789123",
    paymentDate: "2026-12-14",
    status: "Pending",
  },
  {
    id: 4,
    transactionId: "TXN202612004",
    applicationId: "APP2026004",
    studentName: "Sneha Patil",
    email: "sneha@gmail.com",
    program: "MBA",
    feeType: "Prospectus Fee",
    amount: 1500,
    paymentMode: "UPI",
    referenceNumber: "UPI456123789",
    paymentDate: "2026-12-15",
    status: "Rejected",
  },
  {
    id: 5,
    transactionId: "TXN202612005",
    applicationId: "APP2026005",
    studentName: "Rohan Gupta",
    email: "rohan@gmail.com",
    program: "BBA",
    feeType: "Caution Deposit",
    amount: 5000,
    paymentMode: "Card",
    referenceNumber: "CARD987654321",
    paymentDate: "2026-12-18",
    status: "Verified",
  },
];

export default function PaymentConfirmation() {
  const [payments, setPayments] = useState(initialPayments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [feeFilter, setFeeFilter] = useState("All");
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [remarks, setRemarks] = useState("");

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const query = search.toLowerCase();

      const matchesSearch =
        payment.studentName.toLowerCase().includes(query) ||
        payment.applicationId.toLowerCase().includes(query) ||
        payment.transactionId.toLowerCase().includes(query) ||
        payment.referenceNumber.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || payment.status === statusFilter;

      const matchesFee =
        feeFilter === "All" || payment.feeType === feeFilter;

      return matchesSearch && matchesStatus && matchesFee;
    });
  }, [payments, search, statusFilter, feeFilter]);

  const verifiedPayments = payments.filter(
    (payment) => payment.status === "Verified"
  );

  const pendingPayments = payments.filter(
    (payment) => payment.status === "Pending"
  );

  const rejectedPayments = payments.filter(
    (payment) => payment.status === "Rejected"
  );

  const totalVerifiedAmount = verifiedPayments.reduce(
    (sum, payment) => sum + payment.amount,
    0
  );

  const updateStatus = (id, status) => {
    setPayments((previous) =>
      previous.map((payment) =>
        payment.id === id ? { ...payment, status } : payment
      )
    );

    setSelectedPayment((previous) =>
      previous?.id === id ? { ...previous, status } : previous
    );

    setRemarks("");
  };

  const statusStyle = {
    Verified: "bg-green-50 text-green-700",
    Pending: "bg-yellow-50 text-yellow-700",
    Rejected: "bg-red-50 text-red-700",
  };

  const handlePrintReceipt = (payment) => {
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to print the receipt.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Payment Receipt - ${payment.transactionId}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 40px;
            color: #333;
          }
          .receipt {
            max-width: 650px;
            margin: auto;
            border: 1px solid #ddd;
            padding: 30px;
          }
          h1 { color: #ff6b00; }
          .row {
            display: flex;
            justify-content: space-between;
            padding: 12px 0;
            border-bottom: 1px solid #eee;
          }
          .total {
            font-size: 20px;
            font-weight: bold;
          }
          .footer {
            margin-top: 35px;
            color: #777;
            font-size: 12px;
            text-align: center;
          }
        </style>
      </head>
      <body>
        <div class="receipt">
          <h1>MIT University Shillong</h1>
          <h2>Payment Receipt</h2>
          <p>Receipt / Transaction ID: ${payment.transactionId}</p>
          <div class="row"><span>Student</span><strong>${payment.studentName}</strong></div>
          <div class="row"><span>Application ID</span><strong>${payment.applicationId}</strong></div>
          <div class="row"><span>Program</span><strong>${payment.program}</strong></div>
          <div class="row"><span>Fee Category</span><strong>${payment.feeType}</strong></div>
          <div class="row"><span>Payment Mode</span><strong>${payment.paymentMode}</strong></div>
          <div class="row"><span>Reference Number</span><strong>${payment.referenceNumber}</strong></div>
          <div class="row"><span>Payment Date</span><strong>${payment.paymentDate}</strong></div>
          <div class="row total"><span>Amount</span><strong>${formatCurrency(payment.amount)}</strong></div>
          <div class="row"><span>Payment Status</span><strong>${payment.status}</strong></div>
          <div class="footer">
            This receipt is generated from the Registrar payment interface.
            <br/>MIT University Shillong
          </div>
        </div>
        <script>window.onload = () => window.print();<\/script>
      </body>
      </html>
    `);

    printWindow.document.close();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Payment Confirmation
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Review student fee transactions and confirm payment records.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <Download size={17} />
          Export / Print
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Transactions"
          value={payments.length}
          icon={<CreditCard size={23} />}
          color="orange"
        />

        <StatCard
          title="Verified Payments"
          value={verifiedPayments.length}
          icon={<CheckCircle2 size={23} />}
          color="green"
        />

        <StatCard
          title="Pending Verification"
          value={pendingPayments.length}
          icon={<Clock size={23} />}
          color="yellow"
        />

        <StatCard
          title="Verified Amount"
          value={formatCurrency(totalVerifiedAmount)}
          icon={<IndianRupee size={23} />}
          color="blue"
        />
      </div>

      {/* Payment Records */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-100 p-5">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold text-gray-800">
                Payment Transactions
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Manage and review all submitted fee transactions.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-full bg-green-50 px-3 py-1.5 font-medium text-green-700">
                Verified: {verifiedPayments.length}
              </span>
              <span className="rounded-full bg-yellow-50 px-3 py-1.5 font-medium text-yellow-700">
                Pending: {pendingPayments.length}
              </span>
              <span className="rounded-full bg-red-50 px-3 py-1.5 font-medium text-red-700">
                Rejected: {rejectedPayments.length}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="relative md:col-span-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search student, transaction or reference..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-orange-400"
            >
              <option value="All">All Payment Status</option>
              <option value="Pending">Pending</option>
              <option value="Verified">Verified</option>
              <option value="Rejected">Rejected</option>
            </select>

            <select
              value={feeFilter}
              onChange={(e) => setFeeFilter(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-orange-400"
            >
              <option value="All">All Fee Categories</option>
              <option value="Admission Fee">Admission Fee</option>
              <option value="Semester Fee">Semester Fee</option>
              <option value="Prospectus Fee">Prospectus Fee</option>
              <option value="Caution Deposit">Caution Deposit</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs uppercase tracking-wide text-gray-500">
                <th className="px-5 py-4 font-semibold">Student</th>
                <th className="px-5 py-4 font-semibold">Transaction ID</th>
                <th className="px-5 py-4 font-semibold">Fee Category</th>
                <th className="px-5 py-4 font-semibold">Amount</th>
                <th className="px-5 py-4 font-semibold">Payment Mode</th>
                <th className="px-5 py-4 font-semibold">Payment Date</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredPayments.map((payment) => (
                <tr
                  key={payment.id}
                  className="transition hover:bg-orange-50/30"
                >
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-800">
                      {payment.studentName}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {payment.applicationId}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {payment.transactionId}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {payment.feeType}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                    {formatCurrency(payment.amount)}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {payment.paymentMode}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {formatDate(payment.paymentDate)}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[payment.status]}`}
                    >
                      {payment.status === "Verified" && <CheckCircle2 size={13} />}
                      {payment.status === "Pending" && <Clock size={13} />}
                      {payment.status === "Rejected" && <XCircle size={13} />}
                      {payment.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={() => {
                        setSelectedPayment(payment);
                        setRemarks("");
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-orange-200 px-3 py-2 text-xs font-semibold text-orange-600 hover:bg-orange-50"
                    >
                      <Eye size={15} />
                      Review
                    </button>
                  </td>
                </tr>
              ))}

              {filteredPayments.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-12 text-center">
                    <CreditCard className="mx-auto mb-3 text-gray-300" size={35} />
                    <p className="font-medium text-gray-600">
                      No payment records found
                    </p>
                    <p className="mt-1 text-sm text-gray-400">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Review Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-6 w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between bg-gradient-to-r from-[#FF851B] to-[#FF5A00] p-5 text-white">
              <div>
                <h2 className="text-lg font-semibold">Payment Review</h2>
                <p className="mt-1 text-xs text-orange-50">
                  {selectedPayment.transactionId}
                </p>
              </div>

              <button
                onClick={() => setSelectedPayment(null)}
                className="rounded-lg p-2 hover:bg-white/20"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="rounded-xl border border-orange-100 bg-orange-50/50 p-4">
                <p className="text-sm text-gray-500">Payment Amount</p>
                <h2 className="mt-1 text-2xl font-bold text-gray-800">
                  {formatCurrency(selectedPayment.amount)}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {selectedPayment.feeType}
                </p>
              </div>

              <div>
                <h3 className="mb-3 text-sm font-semibold text-gray-800">
                  Student & Transaction Information
                </h3>

                <div className="space-y-3">
                  {[
                    ["Student Name", selectedPayment.studentName],
                    ["Email", selectedPayment.email],
                    ["Application ID", selectedPayment.applicationId],
                    ["Program", selectedPayment.program],
                    ["Transaction ID", selectedPayment.transactionId],
                    ["Reference Number", selectedPayment.referenceNumber],
                    ["Payment Mode", selectedPayment.paymentMode],
                    ["Payment Date", formatDate(selectedPayment.paymentDate)],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex flex-col justify-between gap-1 border-b border-gray-100 pb-2 sm:flex-row"
                    >
                      <span className="text-sm text-gray-500">{label}</span>
                      <span className="break-all text-sm font-medium text-gray-800 sm:text-right">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                <span className="text-sm text-gray-500">Current Status</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[selectedPayment.status]}`}
                >
                  {selectedPayment.status}
                </span>
              </div>

              {selectedPayment.status === "Pending" && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Review Remarks
                  </label>
                  <textarea
                    rows="3"
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Enter remarks or rejection reason..."
                    className="w-full resize-none rounded-lg border border-gray-200 p-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {selectedPayment.status === "Pending" && (
                  <>
                    <button
                      onClick={() =>
                        updateStatus(selectedPayment.id, "Verified")
                      }
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                    >
                      <ShieldCheck size={17} />
                      Verify Payment
                    </button>

                    <button
                      onClick={() => {
                        if (!remarks.trim()) {
                          alert("Please enter a rejection reason.");
                          return;
                        }
                        updateStatus(selectedPayment.id, "Rejected");
                      }}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                    >
                      <XCircle size={17} />
                      Reject
                    </button>
                  </>
                )}

                {selectedPayment.status === "Verified" && (
                  <button
                    onClick={() => handlePrintReceipt(selectedPayment)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#FF851B] to-[#FF5A00] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                  >
                    <Receipt size={17} />
                    Print Receipt
                  </button>
                )}

                {selectedPayment.status === "Rejected" && (
                  <p className="w-full rounded-lg bg-red-50 p-3 text-sm text-red-700">
                    This payment has been rejected. A corrected transaction
                    must be submitted for review.
                  </p>
                )}
              </div>
            </div>

            <div className="flex justify-end border-t border-gray-100 p-4">
              <button
                onClick={() => setSelectedPayment(null)}
                className="rounded-lg border border-gray-200 px-5 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, color }) {
  const colors = {
    orange: "bg-orange-50 text-orange-600",
    green: "bg-green-50 text-green-600",
    yellow: "bg-yellow-50 text-yellow-600",
    blue: "bg-blue-50 text-blue-600",
  };

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-gray-500">{title}</p>
          <h2 className="mt-2 truncate text-2xl font-bold text-gray-800">
            {value}
          </h2>
        </div>
        <div className={`rounded-xl p-3 ${colors[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
