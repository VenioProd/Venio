import SharedProjectChat from '../ProjectChat'

const ProjectChat = ({ projectId }: { projectId: string }) => (
  <SharedProjectChat key={projectId} projectId={projectId} admin />
)

export default ProjectChat
