export function TypingIndicator() {
  return (
    <div className="justify-left flex space-x-1">
      <div className="rounded-lg bg-muted p-3">
        <div className="flex space-x-1">
          <div className="h-2 w-2 bg-current rounded-full animate-bounce" />
          <div className="h-2 w-2 bg-current rounded-full animate-bounce delay-75" />
          <div className="h-2 w-2 bg-current rounded-full animate-bounce delay-150" />
        </div>
      </div>
    </div>
  );
}
