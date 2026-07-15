// components

const AccountMenu = () => {
  return (
    <button
      className={
        "hover:bg-muted flex cursor-pointer items-center gap-2 rounded-full p-1"
      }
    >
      <span className="bg-muted size-8 rounded-full" />
      <span className="pr-1 text-base font-medium text-gray-800">
        Bông hay dỗi
      </span>
    </button>
  );
};

export default AccountMenu;
