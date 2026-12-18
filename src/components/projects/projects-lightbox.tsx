import * as Lightbox from "@ramka/react/lightbox";
import type { CSSProperties } from "react";

export type ProjectLightboxItem = {
   id: string;
   title: string;
   thumbSrc: string;
   src: string;
   width: number;
   height: number;
};

export type ProjectGalleryItem = {
   id: string;
   title: string;
   description: string;
   tags: readonly string[];
   lightbox: ProjectLightboxItem | null;
};

const controlButtonClass =
   "inline-flex size-9 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white/90 backdrop-blur-md transition-colors duration-150 hover:bg-black/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-30 cursor-pointer";

function TriggerThumb({
   item,
   priority = false,
}: {
   item: ProjectLightboxItem;
   priority?: boolean;
}) {
   return (
      <Lightbox.Trigger
         itemId={item.id}
         aria-label={`Powiększ podgląd projektu ${item.title}`}
         className="group/thumb focus-visible:ring-accent relative block size-full cursor-zoom-in overflow-hidden rounded-lg outline-none focus-visible:ring-2"
      >
         {({ imageRef }) => (
            <>
               <img
                  ref={imageRef}
                  src={item.thumbSrc}
                  alt={item.title}
                  width={1024}
                  height={504}
                  loading={priority ? "eager" : "lazy"}
                  decoding={priority ? "sync" : "async"}
                  className="size-full object-cover transition-transform duration-300 group-hover/thumb:scale-[1.03]"
               />
               <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 bottom-2 flex size-7 items-center justify-center rounded-md border border-white/15 bg-black/60 text-white/90 opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/thumb:opacity-100 group-focus-visible/thumb:opacity-100"
               >
                  <svg
                     width="14"
                     height="14"
                     viewBox="0 0 24 24"
                     fill="none"
                     stroke="currentColor"
                     strokeWidth="2"
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     aria-hidden="true"
                  >
                     <path d="M15 3h6v6" />
                     <path d="M9 21H3v-6" />
                     <path d="M21 3l-7 7" />
                     <path d="M3 21l7-7" />
                  </svg>
               </span>
            </>
         )}
      </Lightbox.Trigger>
   );
}

function LightboxPortalContent({ items }: { items: ProjectLightboxItem[] }) {
   const backdropStyle = {
      opacity: "calc(1 - var(--lightbox-pull-progress, 0) * 0.6)",
   } as CSSProperties;

   return (
      <Lightbox.Portal>
         <Lightbox.Backdrop
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm transition-opacity duration-200 data-pulling:transition-none"
            style={backdropStyle}
         />

         <Lightbox.Content
            aria-label="Galeria zdjęć projektów"
            className="fixed inset-0 z-50 flex flex-col outline-none"
         >
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between p-4 sm:p-5">
               <Lightbox.Counter className="pointer-events-auto rounded-full border border-white/15 bg-black/55 px-3 py-1 text-xs font-medium text-white/90 tabular-nums backdrop-blur-md" />

               <div className="pointer-events-auto flex items-center gap-1.5">
                  <Lightbox.ZoomOut aria-label="Pomniejsz" className={controlButtonClass}>
                     <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                     >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                        <path d="M8 11h6" />
                     </svg>
                  </Lightbox.ZoomOut>

                  <Lightbox.ZoomIn aria-label="Powiększ" className={controlButtonClass}>
                     <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                     >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                        <path d="M11 8v6" />
                        <path d="M8 11h6" />
                     </svg>
                  </Lightbox.ZoomIn>

                  <Lightbox.Close aria-label="Zamknij podgląd" className={controlButtonClass}>
                     <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                     >
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                     </svg>
                  </Lightbox.Close>
               </div>
            </div>

            <Lightbox.Stage className="relative flex min-h-0 flex-1 items-center justify-center">
               <Lightbox.Slides
                  aria-label="Zdjęcia projektów"
                  aria-roledescription="carousel"
                  className="flex size-full snap-x snap-mandatory overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden"
               >
                  {items.map((item, idx) => (
                     <Lightbox.Slide
                        key={item.id}
                        className="flex size-full shrink-0 basis-full items-center justify-center p-4 pt-16 pb-16 sm:p-14"
                     >
                        <Lightbox.Item
                           index={idx}
                           itemId={item.id}
                           caption={item.title}
                           aria-roledescription="slide"
                           aria-label={`${idx + 1} z ${items.length}: ${item.title}`}
                           className="flex size-full items-center justify-center"
                        >
                           <Lightbox.Zoom
                              zoomStep={1.25}
                              wheelSensitivity={400}
                              className="flex size-full items-center justify-center"
                           >
                              <Lightbox.Media width={item.width} height={item.height}>
                                 <img
                                    src={item.src}
                                    alt={item.title}
                                    width={item.width}
                                    height={item.height}
                                    className="rounded-xl border border-white/10 object-contain shadow-2xl"
                                 />
                              </Lightbox.Media>
                           </Lightbox.Zoom>
                        </Lightbox.Item>
                     </Lightbox.Slide>
                  ))}
               </Lightbox.Slides>

               {items.length > 1 && (
                  <>
                     <Lightbox.Previous
                        aria-label="Poprzedni projekt"
                        className={`${controlButtonClass} absolute top-1/2 left-3 z-20 hidden -translate-y-1/2 sm:inline-flex`}
                     >
                        <svg
                           width="18"
                           height="18"
                           viewBox="0 0 24 24"
                           fill="none"
                           stroke="currentColor"
                           strokeWidth="2"
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           aria-hidden="true"
                        >
                           <path d="m15 18-6-6 6-6" />
                        </svg>
                     </Lightbox.Previous>

                     <Lightbox.Next
                        aria-label="Następny projekt"
                        className={`${controlButtonClass} absolute top-1/2 right-3 z-20 hidden -translate-y-1/2 sm:inline-flex`}
                     >
                        <svg
                           width="18"
                           height="18"
                           viewBox="0 0 24 24"
                           fill="none"
                           stroke="currentColor"
                           strokeWidth="2"
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           aria-hidden="true"
                        >
                           <path d="m9 18 6-6-6-6" />
                        </svg>
                     </Lightbox.Next>
                  </>
               )}
            </Lightbox.Stage>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-center p-4 sm:p-5">
               <Lightbox.Caption className="pointer-events-auto rounded-full border border-white/15 bg-black/55 px-4 py-1.5 text-sm font-medium text-white/95 backdrop-blur-md" />
            </div>
         </Lightbox.Content>
      </Lightbox.Portal>
   );
}

const smallTagClass =
   "inline-flex items-center justify-center rounded-full font-medium whitespace-nowrap px-2.5 py-0.5 text-xs border border-accent/12 bg-accent/[0.07] text-foreground/70 shadow-[inset_0_1px_0_color-mix(in_oklab,var(--color-accent)_6%,transparent)]";

export function ProjectsGallery({ projects }: { projects: ProjectGalleryItem[] }) {
   const lightboxItems = projects
      .map((p) => p.lightbox)
      .filter((item): item is ProjectLightboxItem => item !== null);

   return (
      <Lightbox.Root loop>
         <ul className="flex flex-col gap-3">
            {projects.map((project, idx) => (
               <li key={project.id}>
                  <article className="group border-border/50 bg-card-surface hover:border-accent/30 focus-within:border-accent/50 relative flex flex-col gap-4 overflow-hidden rounded-xl border p-3.5 transition-colors duration-200 md:flex-row md:items-center md:gap-6">
                     <div
                        className="pointer-events-none absolute top-0 z-10 h-px"
                        style={{
                           insetInline: "10%",
                           backgroundImage:
                              "linear-gradient(to right, transparent, color-mix(in oklab, var(--color-accent) 20%, transparent), transparent)",
                        }}
                        aria-hidden="true"
                     />

                     {project.lightbox ? (
                        <div
                           className="border-border/50 bg-background-secondary relative z-10 w-full shrink-0 overflow-hidden rounded-lg border md:w-56 lg:w-60"
                           style={{ aspectRatio: "128 / 63" }}
                        >
                           <TriggerThumb item={project.lightbox} priority={idx < 2} />
                        </div>
                     ) : (
                        <div
                           className="border-border/50 bg-background text-foreground-secondary flex w-full shrink-0 items-center justify-center rounded-lg border text-xs md:w-56 lg:w-60"
                           style={{ aspectRatio: "128 / 63" }}
                        >
                           Brak podglądu
                        </div>
                     )}

                     <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <h2 className="text-foreground group-hover:text-accent group-focus-within:text-accent text-lg leading-snug font-semibold text-pretty transition-colors duration-200">
                           <a
                              href={`/projekty/${project.id}`}
                              className="outline-none after:absolute after:inset-0 focus-visible:underline"
                           >
                              {project.title}
                           </a>
                        </h2>

                        <p className="text-foreground-body text-caption line-clamp-2 leading-relaxed">
                           {project.description}
                        </p>

                        <ul className="mt-1 flex flex-wrap items-center gap-1.5">
                           {project.tags.slice(0, 4).map((tag) => (
                              <li key={tag} className={smallTagClass}>
                                 {tag}
                              </li>
                           ))}
                           {project.tags.length > 4 && (
                              <li className={smallTagClass}>+{project.tags.length - 4}</li>
                           )}
                        </ul>
                     </div>
                  </article>
               </li>
            ))}
         </ul>

         {lightboxItems.length > 0 && <LightboxPortalContent items={lightboxItems} />}
      </Lightbox.Root>
   );
}

export function ProjectImageLightbox({ item }: { item: ProjectLightboxItem }) {
   return (
      <Lightbox.Root>
         <TriggerThumb item={item} priority />
         <LightboxPortalContent items={[item]} />
      </Lightbox.Root>
   );
}
