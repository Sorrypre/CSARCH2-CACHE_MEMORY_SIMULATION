import React from "react";

export default function ProfileName({ image, name }) {
    return (
        <div className="flex flex-col items-center gap-3">
            <div className="w-40 h-40 rounded-full bg-shadow-grey-900 border-2 border-shadow-grey-700 overflow-hidden flex items-center justify-center">
                {image ? (
                    <img
                        src={image}
                        alt={name}
                        className="w-full h-full object-cover"
                    />
                ) : null}
            </div>
            <span className="text-base font-semibold text-shadow-grey">{name}</span>
        </div>
    );
}