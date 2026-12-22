"use client";

import React from "react";
import AdmissionPopup, { type AdmissionPopupData } from "./admission-popup";
import EventPopup from "./event-popup";

interface PopupManagerProps {
  admissionPopup: AdmissionPopupData | null;
  event: {
    id: string;
    newsHeading: string;
    newsImage: { url: string };
  } | null;
}

const PopupManager = ({ admissionPopup, event }: PopupManagerProps) => {
  const hasActiveAdmissionPopup = Boolean(
    admissionPopup &&
      admissionPopup.isActive !== false &&
      admissionPopup.images?.length > 0
  );

  // Show Admission Open popup first when active in Hygraph;
  // otherwise fall back to the latest event popup.
  if (hasActiveAdmissionPopup) {
    return <AdmissionPopup popup={admissionPopup} />;
  }

  return <EventPopup event={event} />;
};

export default PopupManager;
