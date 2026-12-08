import Image, { StaticImageData } from 'next/image';
import { useRef, useState } from 'react';

export type GalleryImage = {
	image: StaticImageData;
	alt: string;
};

export type CardVerticalProps = {
	title: string;
	text: React.ReactNode;
	image: StaticImageData;
	imageAlt?: string;
	/** Further photos shown as thumbnails below the text. They open in the same lightbox. */
	gallery?: GalleryImage[];
	link?: string;
	linkText?: string;
	/** Longer stories span the full news width. Shorter ones pair up on wide screens. */
	featured?: boolean;
};

export default function CardVertical({
	title,
	text,
	image,
	imageAlt,
	gallery = [],
	link,
	linkText,
	featured = false,
}: CardVerticalProps) {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const [current, setCurrent] = useState(0);
	const alt = imageAlt ?? title;
	const images: GalleryImage[] = [{ image, alt }, ...gallery];
	const hasGallery = images.length > 1;
	const shown = images[current] ?? images[0];

	const openLightbox = (index = 0) => {
		setCurrent(index);
		dialogRef.current?.showModal();
	};

	const closeLightbox = () => {
		dialogRef.current?.close();
	};

	const step = (delta: number) => {
		setCurrent((index) => (index + delta + images.length) % images.length);
	};

	return (
		<article
			className={`overflow-hidden rounded-2xl bg-base-100 shadow-xl ${
				featured ? 'xl:col-span-2' : ''
			}`}>
			<div className='p-5 sm:p-6 lg:p-8'>
				<button
					type='button'
					onClick={() => openLightbox(0)}
					className={`relative mb-4 block w-full cursor-zoom-in text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
						featured ? 'md:float-left md:mb-2 md:mr-8 md:w-[min(42%,26rem)]' : ''
					}`}
					aria-label={`${alt} vergrößern`}>
					<Image
						src={image}
						alt=''
						className='h-auto w-full rounded-xl'
						sizes={featured ? '(max-width: 768px) 100vw, 416px' : '(max-width: 1280px) 100vw, 50vw'}
					/>
					<span className='pointer-events-none absolute bottom-3 right-3 rounded-full bg-neutral/80 px-2.5 py-1 text-xs font-medium text-white'>
						{hasGallery ? `${images.length} Fotos` : 'Vergrößern'}
					</span>
				</button>
				<h2 className='mb-3 text-xl font-bold leading-snug'>{title}</h2>
				<div className='space-y-3 text-base leading-relaxed text-base-content/90 [&_h3]:pt-1 [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_p]:m-0 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5'>
					{text}
				</div>
				{gallery.length > 0 && (
					<ul className='clear-both grid grid-cols-3 gap-2 pt-5 sm:grid-cols-4 lg:grid-cols-6' aria-label='Weitere Fotos'>
						{gallery.map((item, index) => (
							<li key={item.image.src}>
								<button
									type='button'
									onClick={() => openLightbox(index + 1)}
									className='block w-full cursor-zoom-in overflow-hidden rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
									aria-label={`${item.alt} vergrößern`}>
									<Image
										src={item.image}
										alt=''
										className='aspect-square h-full w-full object-cover object-top transition-transform duration-200 hover:scale-105'
										sizes='(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 180px'
									/>
								</button>
							</li>
						))}
					</ul>
				)}
				{link && (
					<a className='btn btn-primary mt-4' href={link} target='_blank' rel='noreferrer'>
						{linkText || 'Zur Aktion'}
					</a>
				)}
			</div>
			<dialog
				ref={dialogRef}
				className='image-lightbox'
				aria-label={shown.alt}
				onClick={(event) => {
					if (event.target === event.currentTarget) closeLightbox();
				}}
				onKeyDown={(event) => {
					if (!hasGallery) return;
					if (event.key === 'ArrowRight') step(1);
					if (event.key === 'ArrowLeft') step(-1);
				}}
				onCancel={(event) => {
					event.preventDefault();
					closeLightbox();
				}}>
				<button
					type='button'
					onClick={closeLightbox}
					className='absolute right-4 top-4 z-10 rounded-full bg-neutral/80 px-3 py-2 text-sm font-medium text-white hover:bg-neutral'
					aria-label='Schließen'>
					Schließen
				</button>
				{hasGallery && (
					<>
						<button
							type='button'
							onClick={() => step(-1)}
							className='absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-neutral/80 px-3 py-2 text-xl font-medium text-white hover:bg-neutral sm:left-4'
							aria-label='Vorheriges Foto'>
							‹
						</button>
						<button
							type='button'
							onClick={() => step(1)}
							className='absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-neutral/80 px-3 py-2 text-xl font-medium text-white hover:bg-neutral sm:right-4'
							aria-label='Nächstes Foto'>
							›
						</button>
						<span className='absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-neutral/80 px-3 py-1 text-sm font-medium text-white'>
							{current + 1} / {images.length}
						</span>
					</>
				)}
				<img
					src={shown.image.src}
					alt={shown.alt}
					width={shown.image.width}
					height={shown.image.height}
					className='h-auto max-h-[85vh] w-auto max-w-[min(92vw,1100px)] object-contain'
				/>
			</dialog>
		</article>
	);
}
