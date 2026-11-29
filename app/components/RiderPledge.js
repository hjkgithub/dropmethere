
"use client";

import { useState } from "react";

export default function RiderPledge({ onAgree, onCancel }) {
  const [accepted, setAccepted] = useState(false);

  const commitments = [
    {
      title: "Respect Every Gender",
      text: "I will treat every passenger equally, with dignity and without discrimination."
    },
    {
      title: "Safety Comes First",
      text: "I will make every reasonable effort to ensure my passenger reaches their destination safely."
    },
    {
      title: "Respect and Protect",
      text: "I will respect personal boundaries, privacy and individual choices."
    },
    {
      title: "Zero Harassment",
      text: "I will never harass, threaten, intimidate or behave inappropriately towards any passenger."
    },
    {
      title: "Protect Privacy",
      text: "I will never misuse or share a passenger's personal information."
    },
    {
      title: "Responsible Driving",
      text: "I will follow traffic rules and drive responsibly throughout the journey."
    }
  ];

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.75)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999,
      padding: "15px",
      overflowY: "auto"
    }}>
      <div style={{
        background: "#fff",
        color: "#222",
        width: "100%",
        maxWidth: "480px",
        maxHeight: "90vh",
        overflowY: "auto",
        borderRadius: "20px",
        padding: "24px",
        boxShadow: "0 15px 50px rgba(0,0,0,0.3)"
      }}>

        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "45px" }}>🛡️</div>

          <h2 style={{ marginBottom: "6px" }}>
            Safety & Respect Pledge
          </h2>

          <p style={{ color: "#64748b" }}>
            Every journey deserves respect.
            Every passenger deserves to feel safe.
          </p>
        </div>

        <hr />

        {commitments.map((item, index) => (
          <div key={index} style={{
            display: "flex",
            gap: "12px",
            margin: "17px 0"
          }}>
            <span style={{ fontSize: "22px" }}>✓</span>

            <div>
              <strong>{item.title}</strong>
              <p style={{
                margin: "5px 0 0",
                color: "#64748b",
                fontSize: "14px",
                lineHeight: "1.5"
              }}>
                {item.text}
              </p>
            </div>
          </div>
        ))}

        <div style={{
          background: "#eff6ff",
          padding: "14px",
          borderRadius: "12px",
          marginTop: "20px"
        }}>
          <strong>My Promise</strong>
          <p style={{
            fontSize: "14px",
            marginBottom: 0,
            lineHeight: "1.5"
          }}>
            I understand that trust is earned through actions.
            I accept responsibility for my conduct throughout
            every shared journey.
          </p>
        </div>

        <label style={{
          display: "flex",
          gap: "10px",
          alignItems: "flex-start",
          margin: "20px 0",
          fontSize: "14px",
          lineHeight: "1.5"
        }}>
          <input
            type="checkbox"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            style={{ marginTop: "4px" }}
          />

          I have read and agree to the Safety & Respect Pledge.
        </label>

        <button
          onClick={onAgree}
          disabled={!accepted}
          style={{
            width: "100%",
            padding: "14px",
            border: "none",
            borderRadius: "10px",
            background: accepted ? "#166534" : "#94a3b8",
            color: "white",
            fontWeight: "bold",
            fontSize: "15px",
            cursor: accepted ? "pointer" : "not-allowed"
          }}
        >
          I Agree & Continue
        </button>

        <button
          onClick={onCancel}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "9px",
            background: "white",
            color: "#64748b",
            border: "1px solid #ddd",
            borderRadius: "10px"
          }}
        >
          Cancel
        </button>

      </div>
    </div>
  );
  }
              
