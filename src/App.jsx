import ChatWidget from './features/chatbot';

function App() {
  return (
    <div className="min-h-screen bg-gray-200">
      <h1 className="text-center pt-20 text-3xl font-bold">CodesRahul, ChatBot Assistant!</h1>
      {/* Just drop this tag anywhere, it floats automatically */}
      <ChatWidget />
    </div>
  );
}
export default App;