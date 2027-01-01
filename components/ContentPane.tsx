import Image, { StaticImageData } from "next/image";
interface ContentPaneBaseProps {
    leftOriented: boolean;
    title: string;
    subtitle: string;
    children: React.ReactNode | any;
    imgClassName?: string;
}

// A pane shows either an image or a muted, looping video.
type ContentPaneProps = ContentPaneBaseProps &
    (
        | { img: StaticImageData; video?: undefined }
        | { video: string; img?: undefined }
    );

const ContentPane = ({
    leftOriented,
    img,
    video,
    title,
    subtitle,
    children,
    imgClassName = "",
}: ContentPaneProps) => {
    return (
        <div
            className={`relative flex flex-col items-center bg-black bg-opacity-90 lg:bg-opacity-80 py-32`}
        >
            <div className={`relative z-10 flex w-full max-w-[95rem] flex-col gap-x-16 px-8 md:px-16 lg:w-[85vw] lg:px-0 ${
                leftOriented ? "lg:flex-row" : "lg:flex-row-reverse"
            } max-lg:items-center`}>
            <div
                className={`flex flex-col justify-center text-white max-lg:items-center lg:w-[51%]`}
            >
                <div className="text-3xl font-black max-lg:text-center lg:text-4xl">
                    {title}&nbsp;<span className="text-wato-teal">{"//"}</span>
                </div>
                <div className="text-base italic text-wato-teal max-lg:text-center lg:text-lg lg:mb-6 lg:mt-2">
                    {subtitle}
                </div>
                <div className="max-lg:py-8 max-lg:text-sm">
                    {children}
                </div>
            </div>

            <div
                className={`flex w-4/5 justify-center self-center lg:w-[45%]`}
            >
                {video ? (
                    <video
                        autoPlay
                        playsInline
                        muted
                        loop
                        className={`w-full rounded-md ${imgClassName}`}
                    >
                        <source src={video} type="video/mp4" />
                    </video>
                ) : (
                    img && (
                        <Image
                            alt="image"
                            src={img}
                            className={`rounded-md ${imgClassName}`}
                        />
                    )
                )}
            </div>
            </div>
        </div>
    );
};

export default ContentPane;
