import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import PageHeading from "../../components/ui/PageHeading";
import TeamDirectory from "../../components/team/TeamDirectory";
import AddTeamMemberDialog from "../../components/team/AddTeamMemberDialog";
import { loadTeam, saveTeam } from "../../services/teamStorage";
import type { TeamMember } from "../../types/team";

export default function TeamPage() {
  const [team, setTeam] = useState<TeamMember[]>(loadTeam);
  const [inviteOpen, setInviteOpen] = useState(false);

  useEffect(() => saveTeam(team), [team]);

  return (
    <>
      <PageHeading
        title="Team"
        subtitle="Manage members, availability, and workload."
        action={<button className="button primary" onClick={() => setInviteOpen(true)}><Plus size={16} /> Invite Member</button>}
      />
      <TeamDirectory team={team} />
      <AddTeamMemberDialog
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        onAdd={(member) => {
          setTeam((current) => [...current, member]);
          setInviteOpen(false);
        }}
      />
    </>
  );
}
