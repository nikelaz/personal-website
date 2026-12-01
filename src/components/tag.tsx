import { clsx } from "clsx";

type TagProps = Readonly<{
  color?: TagColor;
}> & ChildrenProps;

export type TagColor = 'blue' | 'green' | 'amber';

const resolveColor = (color?: TagColor) => {
  switch (color) {
    case 'amber':
      return 'bg-amber-700 text-white';
    case 'blue':
      return 'bg-blue-700 text-white';
    case 'green':
      return 'bg-green-700 text-white';
    default:
      return 'bg-neutral-300/60 dark:bg-neutral-600/40';
  }
};

const Tag = (props: TagProps) => {
  return (
    <div className={clsx("text-xs text-nautral-900 black:text-white font-medium leading-none whitespace-nowrap rounded-full py-1 px-2 w-fit", resolveColor(props.color))}>
      {props.children}
    </div>
  );
}

export default Tag;
