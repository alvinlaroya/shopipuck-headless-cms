"use client";


const Banner = ({ content }) => {
    return (
        <div className="w-full h-6 bg-red-500 flex items-center justify-center">
            <span>{content}</span>
        </div>
    );
}

export default Banner;
