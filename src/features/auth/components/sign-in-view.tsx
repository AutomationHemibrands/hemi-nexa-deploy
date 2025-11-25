import Image from 'next/image';
import { SignIn as ClerkSignInForm } from '@clerk/nextjs';
import Link from 'next/link';

export default function SignInViewPage() {
  return (
    <div className='relative h-screen flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0'>
      {/* Lado izquierdo: Branding Hemisphere */}
      <div className='relative hidden h-full flex-col p-10 text-white lg:flex dark:border-r'>
        {/* Fondo con gradient en base al color principal */}
        <div
          className='absolute inset-0'
          style={{
            background:
              'linear-gradient(135deg, var(--color-orange-700) 0%, #1e1e1e 80%)'
          }}
        />

        {/* Contenedor que centra logo */}
        <div className='relative z-20 flex flex-1 items-center justify-center'>
          <div className='flex flex-col items-center text-white'>
            <Image
              src='/hemilogo_white.png'
              alt='Hemisphere Logo'
              width={500}
              height={500}
              className='mb-4 drop-shadow-xl'
            />
            <h1 className='text-2xl font-semibold'>Hemisphere Product App</h1>
          </div>
        </div>
      </div>

      {/* Lado derecho: Formulario */}
      <div className='flex h-full items-center justify-center p-4 lg:p-8'>
        <div className='flex w-full max-w-md flex-col items-center justify-center space-y-6'>
          {/* Logo en mobile */}
          <Image
            src='/hemilogo_white.png'
            alt='Hemisphere Logo'
            width={200}
            height={200}
            className='mb-2 lg:hidden'
          />

          <ClerkSignInForm />

          <p className='text-muted-foreground px-8 text-center text-sm'>
            By signing in, you agree to the{' '}
            <Link
              href='/terms'
              className='hover:text-primary underline underline-offset-4'
            >
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link
              href='/privacy'
              className='hover:text-primary underline underline-offset-4'
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
