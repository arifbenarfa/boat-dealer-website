document.addEventListener('DOMContentLoaded', () => {
  const boatSelect = document.querySelector('#boat');
  if (boatSelect) {
    const requestedBoat = new URLSearchParams(window.location.search).get('boat');
    if (requestedBoat && [...boatSelect.options].some(option => option.value === requestedBoat)) {
      boatSelect.value = requestedBoat;
    }
  }

  const form = document.querySelector('#inquiry-form');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const boatLabel = boatSelect.options[boatSelect.selectedIndex].text;
      const subject = encodeURIComponent(`Boat enquiry: ${boatLabel}`);
      const body = encodeURIComponent(
        `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not provided'}\nBoat: ${boatLabel}\n\n${data.get('message')}`
      );
      const status = document.querySelector('#form-status');
      status.textContent = 'Your email app should open with the enquiry ready to send.';
      window.location.href = `mailto:hello@northlinemarine.example?subject=${subject}&body=${body}`;
    });
  }
});
