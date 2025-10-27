import React from "react";

export const metadata = {
  title: "MVP Bet Tracker",
  description: "Trash talk data for Jon, Travis, and Kyle",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, backgroundColor: "#0f172a" }}>
        {children}
      </body>
    </html>
  );
}

