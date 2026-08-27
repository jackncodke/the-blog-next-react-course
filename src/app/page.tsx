import clsx from 'clsx';

export default function HomePage() {
  return (
    <div>
      <h1
        className={clsx(
          'text-xl',
          'font-bold',
          'text-blue-500',
          'hover:text-white',
          'hover:bg-blue-500',
          'transition-colors',
          'duration-300',
        )}
      >
        Bem-vindo ao meu blog!
      </h1>
    </div>
  );
}
