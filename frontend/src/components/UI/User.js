import React, { forwardRef } from "react";
const User = forwardRef(({ name, role, city }, ref) => {

  return (
    <div ref={ref} style={{ display: "flex", height: 350, justifyContent: "center", flexDirection: "column", gap: 10, border: "1px solid gray", borderRadius: 10 }}>
      <p style={{ fontSize: 14, fontColor: "#0556f3", fontWeight: "800" }}>
        Name: {name}
      </p>
      <p style={{ fontSize: 12, fontWeight: "800" }}>
        Role: {role}
      </p>
      <p style={{ fontSize: 10, fontWeight: "400" }}>
        Name: {city}
      </p>
    </div>
  )
})

export default User;