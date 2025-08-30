"use client";
import { getImagePath } from "@/src/utils";
import { CldUploadWidget } from "next-cloudinary";
import Image from "next/image";
import { useState } from "react";
import { TbPhotoPlus } from "react-icons/tb";

const ImageUpload = ({ image }: { image: string | undefined }) => {
  const [imageURL, setImageURL] = useState("");

  return (
    <CldUploadWidget
      onSuccess={(result, { widget }) => {
        // console.log(result); // aqui viene event -> "success" si esta todo ok; info -> tiene mucha informacion sobre la imagen, lo mas importante es secure_url donde esta alojada la imagen
        if (result.event == "success") {
          widget.close(); // si se sube la imagen, cerramos el widget de cloudinary
          // @ts-expect-error: property 'secure_url' does exist on 'info' property
          setImageURL(result.info.secure_url);
        }
      }}
      uploadPreset="fyzjmc5u"
      options={{
        maxFiles: 1, // maximo de archivos subidos a la vez
        // maxFileSize: 500, // tamaño maximo de la imagen
      }}
    >
      {({ open }) => (
        <>
          <div className=" space-y-2">
            <label className=" text-slate-800">Imagen Producto</label>
            {!imageURL ? (
              <>
                <div
                  className=" cursor-pointer hover:opacity-70 transition p-10 border-neutral-300 flex flex-col justify-center items-center gap-4 text-neutral-600 bg-slate-100"
                  onClick={() => open()}
                >
                  <TbPhotoPlus size={50} />
                  <p className=" text-lg font-semibold">Agregar Imagen</p>
                </div>

                {image && (
                  <div>
                    <p>Imagen previa:</p>
                    <Image
                      width={800}
                      height={600}
                      className="h-24 w-auto rounded-md object-cover"
                      src={getImagePath(image)}
                      alt="Imagen Producto"
                    />
                  </div>
                )}
              </>
            ) : (
              <div className=" w-full h-full flex justify-center">
                <Image
                  width={250}
                  height={250}
                  style={{ objectFit: "contain" }}
                  src={imageURL}
                  alt="Imagen Producto"
                />
              </div>
            )}
          </div>

          {/* para la validacion del formulario y recuperar esa informacion en el submit */}
          <input
            type="hidden"
            name="image"
            defaultValue={imageURL ? imageURL : image} // usamos defaultValue porque el valor esta cambiando y eso me genera errores en la consola del navegador
          />
        </>
      )}
    </CldUploadWidget>
  );
};

export default ImageUpload;
