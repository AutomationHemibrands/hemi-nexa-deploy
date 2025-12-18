'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  IconX,
  IconPhotoPlus,
  IconCloudUpload,
  IconChevronLeft,
  IconChevronRight,
  IconLoader,
  IconPhotoOff
} from '@tabler/icons-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@/components/ui/alert-dialog';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { uploadProductImages } from '../actions/upload-product-images';

type ImageItem = {
  id: string;
  file?: File;
  isNew: boolean;
  path?: string;
};

type Props = {
  initialImageUrls: string[] | undefined; // URLs con SAS Token
  isLoading: boolean;
  productInfo: { techSkuId: number; vendor: string; hemicode: string };
};

export function ProductImageManager({
  initialImageUrls,
  isLoading,
  productInfo
}: Props) {
  const [items, setItems] = useState<ImageItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Inicializar items cuando cargan las fotos de la DB
  useEffect(() => {
    if (initialImageUrls) {
      setItems(
        initialImageUrls.map((url) => ({
          id: url,
          isNew: false,
          // Extraemos el path del SAS URL: techfiles/.../img.jpg?token -> techfiles/.../img.jpg
          path: url.split('?')[0].split('.net/datalake/')[1]
        }))
      );
    }
  }, [initialImageUrls]);

  const currentItem = items[activeIndex];

  // --- Lógica de Galería ---
  const goToNext = useCallback(
    () => setActiveIndex((prev) => (prev + 1) % items.length),
    [items.length]
  );
  const goToPrev = useCallback(
    () => setActiveIndex((prev) => (prev - 1 + items.length) % items.length),
    [items.length]
  );

  // --- Lógica de Archivos ---
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const remainingQuota = 5 - items.length;
      const newFiles = Array.from(e.target.files).slice(0, remainingQuota);

      if (items.length + newFiles.length > 5) {
        toast.error('Maximum 5 images allowed');
      }

      const newItems: ImageItem[] = newFiles.map((file) => ({
        id: URL.createObjectURL(file),
        file,
        isNew: true
      }));

      setItems((prev) => [...prev, ...newItems]);
    }
  };

  const removeItem = (index: number) => {
    setItems((prev) => {
      const newItems = [...prev];
      if (newItems[index].isNew) URL.revokeObjectURL(newItems[index].id);
      newItems.splice(index, 1);
      return newItems;
    });
    if (activeIndex >= items.length - 1)
      setActiveIndex(Math.max(0, items.length - 2));
  };

  // --- Lógica de Guardado ---
  const handleSave = async () => {
    setIsSyncing(true);
    try {
      const formData = new FormData();

      // Separamos lo que se queda de lo nuevo
      items.forEach((item) => {
        if (item.isNew && item.file) {
          formData.append('new_images', item.file);
        } else if (!item.isNew && item.path) {
          formData.append('kept_paths', item.path);
        }
      });

      const result = await uploadProductImages(formData, productInfo);

      if (result.success) {
        toast.success('Changes saved! Images have been uploaded!');
        router.refresh();
      } else {
        toast.error(result.error || 'Error during sync');
      }
    } catch (error) {
      toast.error('Connection error');
    } finally {
      setIsSyncing(false);
    }
  };

  if (isLoading)
    return (
      <div className='flex h-64 items-center justify-center'>
        <IconLoader className='animate-spin' />
      </div>
    );

  return (
    <div className='space-y-6'>
      <div className='mx-auto max-w-[500px]'>
        {/* VIEWPORT DE GALERÍA */}
        <div className='relative aspect-[4/3] overflow-hidden rounded-xl border-2 border-orange-100 bg-white shadow-lg'>
          {items.length > 0 ? (
            <>
              <Image
                src={items[activeIndex].id}
                alt='preview'
                fill
                className='object-contain'
                unoptimized={items[activeIndex].isNew} // Necesario para blobs locales
              />
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <button className='absolute top-2 right-2 z-20 cursor-pointer rounded-full bg-red-500 p-1.5 text-white shadow-lg transition-colors hover:bg-red-600'>
                    <IconX size={18} />
                  </button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will remove the image from the selection.
                      {items[activeIndex]?.isNew
                        ? ' The local upload will be cancelled.'
                        : ' The image will be finally deleted from the database once you save changes.'}
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => removeItem(activeIndex)}
                      className='bg-red-500 hover:bg-red-600'
                    >
                      Remove
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

              {items.length > 1 && (
                <>
                  <Button
                    variant='outline'
                    size='icon'
                    className='absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-white/80'
                    onClick={goToPrev}
                  >
                    <IconChevronLeft />
                  </Button>
                  <Button
                    variant='outline'
                    size='icon'
                    className='absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-white/80'
                    onClick={goToNext}
                  >
                    <IconChevronRight />
                  </Button>
                </>
              )}
            </>
          ) : (
            <div className='text-muted-foreground flex h-full flex-col items-center justify-center'>
              <IconPhotoOff size={48} />
              <p className='mt-2 text-sm'>No images selected</p>
            </div>
          )}
        </div>

        {/* THUMBNAILS + ADD BUTTON */}
        <div className='mt-4 flex flex-wrap justify-center gap-3'>
          {items.map((item, index) => (
            <div
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`relative h-16 w-16 cursor-pointer overflow-hidden rounded-md border-2 transition-all ${index === activeIndex ? 'scale-110 border-orange-500' : 'border-gray-200 opacity-70'}`}
            >
              <Image
                src={item.id}
                alt='thumb'
                fill
                className='object-cover'
                unoptimized={item.isNew}
              />
              {item.isNew && (
                <div className='absolute top-0 left-0 bg-orange-500 px-1 text-[10px] text-white'>
                  NEW
                </div>
              )}
            </div>
          ))}

          {items.length < 5 && (
            <button
              onClick={() => fileInputRef.current?.click()}
              className='hover:bg-muted text-muted-foreground flex h-16 w-16 cursor-pointer items-center justify-center rounded-md border-2 border-dashed'
            >
              <IconPhotoPlus size={24} />
            </button>
          )}
        </div>
      </div>

      <input
        type='file'
        hidden
        ref={fileInputRef}
        onChange={handleFileChange}
        multiple
        accept='image/*'
      />

      {/* BOTÓN DE ACCIÓN FINAL */}
      <div className='flex justify-center pt-4'>
        <Button
          onClick={handleSave}
          disabled={
            isSyncing ||
            (items.length === 0 &&
              (!initialImageUrls || initialImageUrls.length === 0))
          }
          className='w-full max-w-[500px] gap-2 bg-orange-600 text-white hover:bg-orange-700'
        >
          {isSyncing ? (
            <IconLoader className='animate-spin' />
          ) : (
            <IconCloudUpload size={20} />
          )}
          Save All Changes
        </Button>
      </div>
    </div>
  );
}
