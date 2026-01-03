import { Header } from '@/components/Header';
import { RoleSelector } from '@/components/RoleSelector';
import { AssistantBot } from '@/components/AssistantBot';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <RoleSelector />
      <AssistantBot />
    </div>
  );
};

export default Index;
