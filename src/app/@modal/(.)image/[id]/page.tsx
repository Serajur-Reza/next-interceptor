import Modal from "@/components/Modal";
import images from "@/images";
import Image from "next/image";
import React from "react";

export default function SingleImage({ params }) {
  const { id } = params;
  const image = images.find((p) => p.id === id);

  return (
    <Modal>
      {" "}
      <div className="container mx-auto my-10">
        <div className="w-1/2 mx-auto">
          <Image
            alt={image?.name}
            src={image?.src}
            className="w-full object-cover aspect-square "
          />
        </div>
      </div>
    </Modal>
  );
}
