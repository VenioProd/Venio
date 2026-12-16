import ProjectChat from './ProjectChat'

interface ClientProjectChatProps {
  projectId: string
  canComment?: boolean
}

const ClientProjectChat = ({ projectId, canComment }: ClientProjectChatProps) => (
  <ProjectChat key={projectId} projectId={projectId} canComment={canComment} />
)

export default ClientProjectChat
