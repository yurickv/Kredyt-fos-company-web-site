import { depositDocuments } from "@/const/depositData";
import { PdfIcon } from "../icons/depositPage/pdfIcon";

export const SectionInfo = () => {
  return (
    <section className="bg-netural_100 py-[50px]" id="documentsDeposit">
      <div className="div-container">
        <h2 className="title">Інформація для клієнтів</h2>
        <ul className="mt-6 text-primary_700 flex flex-col gap-6 md:grid md:grid-cols-2 md:gap-x-8">
          {depositDocuments.map(({ title, href }) => (
            <li key={href}>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href={href}
                className="flex gap-3 cursor-pointer hover:text-primary_300 transition-colors duration-300"
              >
                <div className="size-6 shrink-0">
                  <PdfIcon />
                </div>
                <span className="md:text-lg">{title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
