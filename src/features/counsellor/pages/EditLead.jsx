
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

const demoLead = {
  name: "Rahul Sharma",
  email: "rahul@gmail.com",
  phone: "9876543210",
  alternatePhone: "9876501234",
  course: "B.Tech CSE",
  qualification: "12th",
  city: "Pune",
  state: "Maharashtra",
  source: "Website",
  remarks: "Interested in computer science.",
};

function EditLead() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState(demoLead);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Updated Lead:", { id, ...formData });
    alert("Lead updated successfully! (Demo only)");

    navigate(`/counsellor/leads/${id}`);
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-orange-500";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-700";

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(`/counsellor/leads/${id}`)}
          className="rounded-lg border border-gray-200 bg-white p-2 text-gray-600 hover:bg-gray-50"
        >
          <ArrowLeft size={19} />
        </button>

        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Edit Lead
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Update student information · Lead #{id}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h3 className="mb-5 border-b border-gray-100 pb-4 font-semibold text-gray-900">
            Personal Information
          </h3>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Full Name *</label>
              <input
                required
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Email Address *</label>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Mobile Number *</label>
              <input
                required
                type="tel"
                pattern="[0-9]{10}"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Alternate Mobile</label>
              <input
                type="tel"
                pattern="[0-9]{10}"
                name="alternatePhone"
                value={formData.alternatePhone}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* Academic Information */}
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h3 className="mb-5 border-b border-gray-100 pb-4 font-semibold text-gray-900">
            Academic Information
          </h3>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Interested Course *</label>
              <select
                required
                name="course"
                value={formData.course}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="B.Tech CSE">B.Tech CSE</option>
                <option value="B.Tech AIML">B.Tech AIML</option>
                <option value="B.Tech ECE">B.Tech ECE</option>
                <option value="MBA">MBA</option>
                <option value="BBA">BBA</option>
                <option value="BCA">BCA</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Qualification *</label>
              <select
                required
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="10th">10th</option>
                <option value="12th">12th</option>
                <option value="Diploma">Diploma</option>
                <option value="Graduation">Graduation</option>
              </select>
            </div>
          </div>
        </section>

        {/* Location Information */}
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h3 className="mb-5 border-b border-gray-100 pb-4 font-semibold text-gray-900">
            Location Information
          </h3>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>City *</label>
              <input
                required
                name="city"
                value={formData.city}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>State *</label>
              <input
                required
                name="state"
                value={formData.state}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* Lead Information */}
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <h3 className="mb-5 border-b border-gray-100 pb-4 font-semibold text-gray-900">
            Lead Information
          </h3>

          <div className="space-y-5">
            <div>
              <label className={labelClass}>Lead Source *</label>
              <select
                required
                name="source"
                value={formData.source}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Website">Website</option>
                <option value="Google Ads">Google Ads</option>
                <option value="Social Media">Social Media</option>
                <option value="School Visit">School Visit</option>
                <option value="Seminar">Seminar</option>
                <option value="Referral">Referral</option>
                <option value="Walk-in">Walk-in</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Remarks</label>
              <textarea
                rows="4"
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate(`/counsellor/leads/${id}`)}
            className="rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
          >
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditLead;
