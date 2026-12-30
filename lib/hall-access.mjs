// Friendship visits still require active membership. Owner removal takes priority.
const friendPair=(left,right)=>`((f.low_id=${left} AND f.high_id=${right}) OR (f.high_id=${left} AND f.low_id=${right}))`;
export const ACCEPTED_FRIEND=(left,right)=>`EXISTS (SELECT 1 FROM friendships f WHERE f.status='accepted' AND ${friendPair(left,right)})`;
export const MEMBER_VALID=`(m.source='invite' OR (m.source='friend' AND ${ACCEPTED_FRIEND('m.user_id','h.owner_id')}))`;
export const HALL_ISLAND_CAPACITY=4;
export const HALL_PLAYER_ACCESS=`(p.user_id=h.owner_id OR EXISTS (SELECT 1 FROM hall_members m WHERE m.hall_id=h.id AND m.user_id=p.user_id AND m.status='active' AND ${MEMBER_VALID}))`;
export const HALL_ACCESS=`(h.owner_id=? OR EXISTS (SELECT 1 FROM hall_members m WHERE m.hall_id=h.id AND m.user_id=? AND m.status='active' AND ${MEMBER_VALID}))`;
