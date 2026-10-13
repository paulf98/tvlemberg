import Image, { StaticImageData } from 'next/image';
import { useRef } from 'react';

export type CardVerticalProps = {
	title: string;
	text: React.ReactNode;
	image: StaticImageData;
	imageAlt?: string;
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
	link,
	linkText,
	featured = false,
}: CardVerticalProps) {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const alt = imageAlt ?? title;

	const openLightbox = () => {
		dialogRef.current?.showModal();
	};

	const closeLightbox = () => {
		dialogRef.current?.close();
	};

	return (
		<article
			className={`overflow-hidden rounded-2xl bg-base-100 shadow-xl ${
				featured ? 'xl:col-span-2' : ''
			}`}>
			<div className='p-5 sm:p-6 lg:p-8'>
				<button
					type='button'
					onClick={openLightbox}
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
						Vergrößern
					</span>
				</button>
				<h2 className='mb-3 text-xl font-bold leading-snug'>{title}</h2>
				<div className='space-y-3 text-base leading-relaxed text-base-content/90 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_p]:m-0 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5'>
					{text}
				</div>
				{link && (
					<a className='btn btn-primary mt-4' href={link} target='_blank' rel='noreferrer'>
						{linkText || 'Zur Aktion'}
					</a>
				)}
			</div>
			<dialog
				ref={dialogRef}
				className='image-lightbox'
				aria-label={alt}
				onClick={(event) => {
					if (event.target === event.currentTarget) closeLightbox();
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
				<img
					src={image.src}
					alt={alt}
					width={image.width}
					height={image.height}
					className='h-auto max-h-[85vh] w-auto max-w-[min(92vw,1100px)] object-contain'
				/>
			</dialog>
		</article>
	);
}
