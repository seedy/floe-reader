import type { Meta, StoryObj } from "@storybook/nextjs";
import Button from "components/Button";
import Toast from "components/Toast";
import type { SyntheticEvent } from "react";
import ToastProvider, { useToast } from ".";

const meta = {
  component: ToastProvider,
  subcomponents: { Toast },
  title: "Components/ToastProvider",
} satisfies Meta<typeof ToastProvider>;

export default meta;

type Story = StoryObj<typeof meta>;

const Consumer = () => {
  const addToast = useToast();

  const onSubmit = async (e: SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    e.preventDefault();
    const target = e.target as typeof e.target & {
      email: { value: string };
    };
    const email = target?.email?.value;
    addToast({ children: email, title: "Succès", variant: "success" });
  };

  return (
    <form onSubmit={onSubmit}>
      <input type="text" name="email" />
      <Button type="submit">Prendre contact</Button>
    </form>
  );
};

export const Default: Story = {
  args: {
    children: <Consumer />,
  },
};
