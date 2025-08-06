"use client";


const CollectionList = ({ children, column }) => {
    return (
        <div className="grid grid-cols-4">
            {children}
        </div>
    );
}

export default CollectionList;
