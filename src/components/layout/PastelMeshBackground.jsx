export function PastelMeshBackground() {
  return (
    <div
      aria-hidden="true"
      style={{ zIndex: -1 }}
      className="pastel-mesh-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Warm Peach Orb */}
      <div className="animate-mesh-peach absolute -top-28 -left-24 h-[32rem] w-[32rem] rounded-full bg-[#FDE2D2] opacity-50 blur-3xl sm:h-[44rem] sm:w-[44rem]" />

      {/* Soft Sage Orb */}
      <div className="animate-mesh-sage absolute top-[18%] -right-24 h-[30rem] w-[30rem] rounded-full bg-[#DCECE3] opacity-50 blur-3xl sm:h-[42rem] sm:w-[42rem]" />

      {/* Muted Lavender Orb */}
      <div className="animate-mesh-lavender absolute -bottom-32 left-[12%] h-[32rem] w-[32rem] rounded-full bg-[#E6E0F8] opacity-50 blur-3xl sm:h-[44rem] sm:w-[44rem]" />
    </div>
  );
}
