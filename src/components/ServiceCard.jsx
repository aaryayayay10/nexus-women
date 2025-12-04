export default function ServiceCard({ index, title, text }) {
  return (
    <div
      className="bg-white rounded-[16px] shadow-md border p-6"
      style={{ width: "300px", height: "300px" }}
    >
      <div className="flex items-start gap-4">

        <div
          className="rounded-full flex items-center justify-center"
          style={{
            width: "40px",
            height: "40px",
            background: "#FAECE7",
          }}
        >
          <span
            className="font-semibold text-bodySmall"
            style={{ fontSize: "14px", color: "#D0440E" }}
          >
            {index}
          </span>
        </div>

        <div>
          <h4
            className="font-semibold"
            style={{ fontSize: "14px", lineHeight: "140%", color: "#000" }}
          >
            {title}
          </h4>
          <p
            className="mt-2 font-normal"
            style={{ fontSize: "14px", lineHeight: "140%", color: "#555" }}
          >
            {text}
          </p>

          <a
            className="text-[#D0440E] text-[14px] mt-3 inline-block font-medium"
          >
            Learn more
          </a>
        </div>
      </div>
    </div>
  );
}
