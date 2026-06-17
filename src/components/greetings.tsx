import React from "react";

// Interface for Greeting component props
interface GreetingProps {
  name: string;
}

// Functional component for Greeting with TypeScript props typing
const Greeting: React.FC<GreetingProps> = ({ name }: GreetingProps) => {
  return <div>Hello, {name}!</div>;
};
export default Greeting;