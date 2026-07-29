"use client";

type ServiceRequestLinkProps = {
  service: string;
  label: string;
};

export default function ServiceRequestLink({
  service,
  label,
}: ServiceRequestLinkProps) {
  function selectService() {
    const serviceField = document.querySelector<HTMLSelectElement>(
      'select[name="Service needed"]',
    );

    if (!serviceField) {
      return;
    }

    serviceField.value = service;
    serviceField.dispatchEvent(new Event("change", { bubbles: true }));
  }

  return (
    <a
      aria-label={`${label}. Opens the request form with ${service} selected.`}
      className="button service-card__button"
      href="#contact"
      onClick={selectService}
    >
      {label} <span aria-hidden="true">↘</span>
    </a>
  );
}
