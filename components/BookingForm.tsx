"use client";

export function BookingForm() {
  return (
    <form
      className="booking-form"
      onSubmit={(e) => {
        e.preventDefault();
      }}
    >
      <div className="form-row">
        <div className="form-group">
          <label>First Name</label>
          <input type="text" placeholder="John" autoComplete="given-name" />
        </div>
        <div className="form-group">
          <label>Last Name</label>
          <input type="text" placeholder="Smith" autoComplete="family-name" />
        </div>
      </div>
      <div className="form-group">
        <label>Email Address</label>
        <input type="email" placeholder="john@email.com" autoComplete="email" />
      </div>
      <div className="form-group">
        <label>Phone Number</label>
        <input type="tel" placeholder="(555) 000-0000" autoComplete="tel" />
      </div>
      <div className="form-group">
        <label>Vehicle (Year, Make, Model)</label>
        <input type="text" placeholder="2022 BMW M4" />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Package</label>
          <select defaultValue="">
            <option value="">Select a package</option>
            <option>Essential Detail — $149+</option>
            <option>Signature Detail — $299+</option>
            <option>Concierge Detail — $549+</option>
          </select>
        </div>
        <div className="form-group">
          <label>Preferred Date</label>
          <input type="date" />
        </div>
      </div>
      <div className="form-group">
        <label>Additional Notes</label>
        <textarea placeholder="Any specific concerns, stains, or areas to focus on..." />
      </div>
      <button className="form-submit" type="submit">
        Request Appointment
      </button>
    </form>
  );
}
