import React, { createContext, useContext, useState } from 'react';

type RoomStatus = 'aktif' | 'menunggu' | 'kosong' | 'tidak_hadir';

type RoomContextType = {
  statusMap: Record<string, RoomStatus>;
  updateStatus: (roomId: string, status: RoomStatus) => void;
};

const RoomContext = createContext<RoomContextType>({
  statusMap: {},
  updateStatus: () => {},
});

export function RoomProvider({ children }: { children: React.ReactNode }) {
  const [statusMap, setStatusMap] = useState<Record<string, RoomStatus>>({});

  const updateStatus = (roomId: string, status: RoomStatus) => {
    setStatusMap((prev) => ({ ...prev, [roomId]: status }));
  };

  return (
    <RoomContext.Provider value={{ statusMap, updateStatus }}>
      {children}
    </RoomContext.Provider>
  );
}

export const useRoomContext = () => useContext(RoomContext);